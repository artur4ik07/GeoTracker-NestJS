/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 20.0, "minX": 0.0, "maxY": 1145.0, "series": [{"data": [[0.0, 20.0], [0.1, 35.0], [0.2, 48.0], [0.3, 56.0], [0.4, 60.0], [0.5, 63.0], [0.6, 69.0], [0.7, 71.0], [0.8, 74.0], [0.9, 78.0], [1.0, 80.0], [1.1, 84.0], [1.2, 88.0], [1.3, 91.0], [1.4, 97.0], [1.5, 101.0], [1.6, 108.0], [1.7, 112.0], [1.8, 118.0], [1.9, 123.0], [2.0, 129.0], [2.1, 135.0], [2.2, 140.0], [2.3, 146.0], [2.4, 154.0], [2.5, 156.0], [2.6, 159.0], [2.7, 161.0], [2.8, 163.0], [2.9, 166.0], [3.0, 168.0], [3.1, 169.0], [3.2, 171.0], [3.3, 173.0], [3.4, 174.0], [3.5, 176.0], [3.6, 178.0], [3.7, 180.0], [3.8, 181.0], [3.9, 183.0], [4.0, 185.0], [4.1, 187.0], [4.2, 190.0], [4.3, 192.0], [4.4, 194.0], [4.5, 196.0], [4.6, 200.0], [4.7, 202.0], [4.8, 206.0], [4.9, 210.0], [5.0, 212.0], [5.1, 215.0], [5.2, 218.0], [5.3, 221.0], [5.4, 223.0], [5.5, 225.0], [5.6, 227.0], [5.7, 230.0], [5.8, 232.0], [5.9, 234.0], [6.0, 236.0], [6.1, 238.0], [6.2, 239.0], [6.3, 240.0], [6.4, 243.0], [6.5, 244.0], [6.6, 245.0], [6.7, 248.0], [6.8, 248.0], [6.9, 249.0], [7.0, 250.0], [7.1, 252.0], [7.2, 253.0], [7.3, 254.0], [7.4, 255.0], [7.5, 256.0], [7.6, 257.0], [7.7, 258.0], [7.8, 259.0], [7.9, 260.0], [8.0, 260.0], [8.1, 262.0], [8.2, 262.0], [8.3, 263.0], [8.4, 264.0], [8.5, 265.0], [8.6, 266.0], [8.7, 266.0], [8.8, 267.0], [8.9, 268.0], [9.0, 269.0], [9.1, 269.0], [9.2, 270.0], [9.3, 270.0], [9.4, 271.0], [9.5, 271.0], [9.6, 272.0], [9.7, 273.0], [9.8, 273.0], [9.9, 274.0], [10.0, 274.0], [10.1, 275.0], [10.2, 276.0], [10.3, 276.0], [10.4, 277.0], [10.5, 277.0], [10.6, 278.0], [10.7, 278.0], [10.8, 279.0], [10.9, 279.0], [11.0, 280.0], [11.1, 281.0], [11.2, 282.0], [11.3, 282.0], [11.4, 283.0], [11.5, 284.0], [11.6, 284.0], [11.7, 285.0], [11.8, 285.0], [11.9, 286.0], [12.0, 286.0], [12.1, 286.0], [12.2, 287.0], [12.3, 287.0], [12.4, 288.0], [12.5, 288.0], [12.6, 288.0], [12.7, 289.0], [12.8, 289.0], [12.9, 290.0], [13.0, 290.0], [13.1, 290.0], [13.2, 291.0], [13.3, 291.0], [13.4, 291.0], [13.5, 292.0], [13.6, 292.0], [13.7, 293.0], [13.8, 293.0], [13.9, 294.0], [14.0, 294.0], [14.1, 294.0], [14.2, 294.0], [14.3, 295.0], [14.4, 295.0], [14.5, 295.0], [14.6, 296.0], [14.7, 296.0], [14.8, 296.0], [14.9, 297.0], [15.0, 297.0], [15.1, 298.0], [15.2, 298.0], [15.3, 299.0], [15.4, 299.0], [15.5, 299.0], [15.6, 299.0], [15.7, 300.0], [15.8, 300.0], [15.9, 300.0], [16.0, 301.0], [16.1, 302.0], [16.2, 302.0], [16.3, 303.0], [16.4, 303.0], [16.5, 303.0], [16.6, 304.0], [16.7, 304.0], [16.8, 304.0], [16.9, 305.0], [17.0, 305.0], [17.1, 305.0], [17.2, 306.0], [17.3, 306.0], [17.4, 306.0], [17.5, 307.0], [17.6, 307.0], [17.7, 307.0], [17.8, 308.0], [17.9, 308.0], [18.0, 309.0], [18.1, 309.0], [18.2, 309.0], [18.3, 309.0], [18.4, 310.0], [18.5, 310.0], [18.6, 310.0], [18.7, 311.0], [18.8, 311.0], [18.9, 311.0], [19.0, 311.0], [19.1, 312.0], [19.2, 312.0], [19.3, 313.0], [19.4, 313.0], [19.5, 314.0], [19.6, 314.0], [19.7, 314.0], [19.8, 315.0], [19.9, 315.0], [20.0, 315.0], [20.1, 316.0], [20.2, 316.0], [20.3, 317.0], [20.4, 317.0], [20.5, 317.0], [20.6, 318.0], [20.7, 318.0], [20.8, 318.0], [20.9, 319.0], [21.0, 319.0], [21.1, 320.0], [21.2, 320.0], [21.3, 320.0], [21.4, 321.0], [21.5, 321.0], [21.6, 321.0], [21.7, 322.0], [21.8, 322.0], [21.9, 322.0], [22.0, 322.0], [22.1, 323.0], [22.2, 323.0], [22.3, 323.0], [22.4, 324.0], [22.5, 324.0], [22.6, 324.0], [22.7, 325.0], [22.8, 325.0], [22.9, 325.0], [23.0, 326.0], [23.1, 326.0], [23.2, 327.0], [23.3, 327.0], [23.4, 327.0], [23.5, 327.0], [23.6, 328.0], [23.7, 328.0], [23.8, 329.0], [23.9, 329.0], [24.0, 329.0], [24.1, 330.0], [24.2, 330.0], [24.3, 330.0], [24.4, 330.0], [24.5, 331.0], [24.6, 331.0], [24.7, 331.0], [24.8, 332.0], [24.9, 332.0], [25.0, 332.0], [25.1, 332.0], [25.2, 333.0], [25.3, 333.0], [25.4, 333.0], [25.5, 334.0], [25.6, 334.0], [25.7, 335.0], [25.8, 335.0], [25.9, 335.0], [26.0, 335.0], [26.1, 336.0], [26.2, 336.0], [26.3, 336.0], [26.4, 337.0], [26.5, 337.0], [26.6, 338.0], [26.7, 338.0], [26.8, 338.0], [26.9, 339.0], [27.0, 339.0], [27.1, 339.0], [27.2, 339.0], [27.3, 340.0], [27.4, 340.0], [27.5, 341.0], [27.6, 341.0], [27.7, 341.0], [27.8, 341.0], [27.9, 342.0], [28.0, 342.0], [28.1, 342.0], [28.2, 343.0], [28.3, 343.0], [28.4, 343.0], [28.5, 344.0], [28.6, 344.0], [28.7, 344.0], [28.8, 345.0], [28.9, 345.0], [29.0, 345.0], [29.1, 345.0], [29.2, 346.0], [29.3, 346.0], [29.4, 346.0], [29.5, 347.0], [29.6, 347.0], [29.7, 347.0], [29.8, 348.0], [29.9, 348.0], [30.0, 348.0], [30.1, 348.0], [30.2, 349.0], [30.3, 349.0], [30.4, 349.0], [30.5, 350.0], [30.6, 350.0], [30.7, 350.0], [30.8, 350.0], [30.9, 351.0], [31.0, 351.0], [31.1, 351.0], [31.2, 351.0], [31.3, 352.0], [31.4, 352.0], [31.5, 352.0], [31.6, 352.0], [31.7, 352.0], [31.8, 353.0], [31.9, 353.0], [32.0, 353.0], [32.1, 354.0], [32.2, 354.0], [32.3, 354.0], [32.4, 354.0], [32.5, 355.0], [32.6, 355.0], [32.7, 355.0], [32.8, 355.0], [32.9, 356.0], [33.0, 356.0], [33.1, 356.0], [33.2, 356.0], [33.3, 357.0], [33.4, 357.0], [33.5, 357.0], [33.6, 357.0], [33.7, 358.0], [33.8, 358.0], [33.9, 358.0], [34.0, 358.0], [34.1, 359.0], [34.2, 359.0], [34.3, 359.0], [34.4, 359.0], [34.5, 359.0], [34.6, 359.0], [34.7, 360.0], [34.8, 360.0], [34.9, 360.0], [35.0, 360.0], [35.1, 361.0], [35.2, 361.0], [35.3, 361.0], [35.4, 361.0], [35.5, 362.0], [35.6, 362.0], [35.7, 362.0], [35.8, 362.0], [35.9, 363.0], [36.0, 363.0], [36.1, 363.0], [36.2, 363.0], [36.3, 364.0], [36.4, 364.0], [36.5, 364.0], [36.6, 364.0], [36.7, 365.0], [36.8, 365.0], [36.9, 365.0], [37.0, 365.0], [37.1, 366.0], [37.2, 366.0], [37.3, 366.0], [37.4, 366.0], [37.5, 367.0], [37.6, 367.0], [37.7, 367.0], [37.8, 367.0], [37.9, 367.0], [38.0, 368.0], [38.1, 368.0], [38.2, 368.0], [38.3, 368.0], [38.4, 369.0], [38.5, 369.0], [38.6, 369.0], [38.7, 369.0], [38.8, 369.0], [38.9, 370.0], [39.0, 370.0], [39.1, 370.0], [39.2, 370.0], [39.3, 370.0], [39.4, 371.0], [39.5, 371.0], [39.6, 371.0], [39.7, 371.0], [39.8, 372.0], [39.9, 372.0], [40.0, 372.0], [40.1, 373.0], [40.2, 373.0], [40.3, 373.0], [40.4, 373.0], [40.5, 374.0], [40.6, 374.0], [40.7, 374.0], [40.8, 374.0], [40.9, 375.0], [41.0, 375.0], [41.1, 375.0], [41.2, 375.0], [41.3, 376.0], [41.4, 376.0], [41.5, 376.0], [41.6, 376.0], [41.7, 377.0], [41.8, 377.0], [41.9, 377.0], [42.0, 377.0], [42.1, 377.0], [42.2, 378.0], [42.3, 378.0], [42.4, 378.0], [42.5, 379.0], [42.6, 379.0], [42.7, 379.0], [42.8, 379.0], [42.9, 380.0], [43.0, 380.0], [43.1, 380.0], [43.2, 381.0], [43.3, 381.0], [43.4, 381.0], [43.5, 381.0], [43.6, 382.0], [43.7, 382.0], [43.8, 382.0], [43.9, 382.0], [44.0, 382.0], [44.1, 383.0], [44.2, 383.0], [44.3, 383.0], [44.4, 384.0], [44.5, 384.0], [44.6, 384.0], [44.7, 384.0], [44.8, 384.0], [44.9, 385.0], [45.0, 385.0], [45.1, 385.0], [45.2, 385.0], [45.3, 386.0], [45.4, 386.0], [45.5, 386.0], [45.6, 386.0], [45.7, 387.0], [45.8, 387.0], [45.9, 387.0], [46.0, 387.0], [46.1, 387.0], [46.2, 388.0], [46.3, 388.0], [46.4, 388.0], [46.5, 388.0], [46.6, 388.0], [46.7, 389.0], [46.8, 389.0], [46.9, 389.0], [47.0, 389.0], [47.1, 390.0], [47.2, 390.0], [47.3, 390.0], [47.4, 390.0], [47.5, 391.0], [47.6, 391.0], [47.7, 391.0], [47.8, 391.0], [47.9, 392.0], [48.0, 392.0], [48.1, 392.0], [48.2, 392.0], [48.3, 393.0], [48.4, 393.0], [48.5, 393.0], [48.6, 393.0], [48.7, 394.0], [48.8, 394.0], [48.9, 394.0], [49.0, 394.0], [49.1, 395.0], [49.2, 395.0], [49.3, 395.0], [49.4, 395.0], [49.5, 396.0], [49.6, 396.0], [49.7, 396.0], [49.8, 396.0], [49.9, 397.0], [50.0, 397.0], [50.1, 397.0], [50.2, 397.0], [50.3, 397.0], [50.4, 397.0], [50.5, 398.0], [50.6, 398.0], [50.7, 398.0], [50.8, 398.0], [50.9, 399.0], [51.0, 399.0], [51.1, 399.0], [51.2, 400.0], [51.3, 400.0], [51.4, 400.0], [51.5, 400.0], [51.6, 400.0], [51.7, 401.0], [51.8, 401.0], [51.9, 401.0], [52.0, 401.0], [52.1, 401.0], [52.2, 402.0], [52.3, 402.0], [52.4, 402.0], [52.5, 402.0], [52.6, 403.0], [52.7, 403.0], [52.8, 403.0], [52.9, 403.0], [53.0, 404.0], [53.1, 404.0], [53.2, 404.0], [53.3, 404.0], [53.4, 405.0], [53.5, 405.0], [53.6, 405.0], [53.7, 405.0], [53.8, 405.0], [53.9, 405.0], [54.0, 406.0], [54.1, 406.0], [54.2, 406.0], [54.3, 406.0], [54.4, 407.0], [54.5, 407.0], [54.6, 407.0], [54.7, 407.0], [54.8, 408.0], [54.9, 408.0], [55.0, 408.0], [55.1, 408.0], [55.2, 408.0], [55.3, 409.0], [55.4, 409.0], [55.5, 409.0], [55.6, 409.0], [55.7, 409.0], [55.8, 410.0], [55.9, 410.0], [56.0, 410.0], [56.1, 410.0], [56.2, 411.0], [56.3, 411.0], [56.4, 411.0], [56.5, 412.0], [56.6, 412.0], [56.7, 412.0], [56.8, 412.0], [56.9, 413.0], [57.0, 413.0], [57.1, 413.0], [57.2, 413.0], [57.3, 413.0], [57.4, 414.0], [57.5, 414.0], [57.6, 414.0], [57.7, 415.0], [57.8, 415.0], [57.9, 415.0], [58.0, 415.0], [58.1, 416.0], [58.2, 416.0], [58.3, 416.0], [58.4, 416.0], [58.5, 417.0], [58.6, 417.0], [58.7, 417.0], [58.8, 417.0], [58.9, 418.0], [59.0, 418.0], [59.1, 418.0], [59.2, 419.0], [59.3, 419.0], [59.4, 419.0], [59.5, 419.0], [59.6, 420.0], [59.7, 420.0], [59.8, 420.0], [59.9, 420.0], [60.0, 421.0], [60.1, 421.0], [60.2, 421.0], [60.3, 421.0], [60.4, 422.0], [60.5, 422.0], [60.6, 422.0], [60.7, 422.0], [60.8, 422.0], [60.9, 423.0], [61.0, 423.0], [61.1, 423.0], [61.2, 423.0], [61.3, 423.0], [61.4, 424.0], [61.5, 424.0], [61.6, 424.0], [61.7, 424.0], [61.8, 425.0], [61.9, 425.0], [62.0, 425.0], [62.1, 426.0], [62.2, 426.0], [62.3, 426.0], [62.4, 426.0], [62.5, 427.0], [62.6, 427.0], [62.7, 427.0], [62.8, 428.0], [62.9, 428.0], [63.0, 428.0], [63.1, 429.0], [63.2, 429.0], [63.3, 429.0], [63.4, 430.0], [63.5, 430.0], [63.6, 430.0], [63.7, 430.0], [63.8, 431.0], [63.9, 431.0], [64.0, 432.0], [64.1, 432.0], [64.2, 432.0], [64.3, 433.0], [64.4, 433.0], [64.5, 433.0], [64.6, 434.0], [64.7, 434.0], [64.8, 434.0], [64.9, 435.0], [65.0, 435.0], [65.1, 435.0], [65.2, 436.0], [65.3, 436.0], [65.4, 437.0], [65.5, 437.0], [65.6, 437.0], [65.7, 438.0], [65.8, 438.0], [65.9, 438.0], [66.0, 439.0], [66.1, 439.0], [66.2, 439.0], [66.3, 440.0], [66.4, 440.0], [66.5, 440.0], [66.6, 441.0], [66.7, 441.0], [66.8, 441.0], [66.9, 442.0], [67.0, 442.0], [67.1, 442.0], [67.2, 443.0], [67.3, 443.0], [67.4, 444.0], [67.5, 444.0], [67.6, 444.0], [67.7, 445.0], [67.8, 445.0], [67.9, 446.0], [68.0, 446.0], [68.1, 446.0], [68.2, 447.0], [68.3, 447.0], [68.4, 447.0], [68.5, 448.0], [68.6, 448.0], [68.7, 449.0], [68.8, 449.0], [68.9, 449.0], [69.0, 449.0], [69.1, 450.0], [69.2, 450.0], [69.3, 451.0], [69.4, 451.0], [69.5, 451.0], [69.6, 452.0], [69.7, 452.0], [69.8, 453.0], [69.9, 453.0], [70.0, 454.0], [70.1, 454.0], [70.2, 455.0], [70.3, 455.0], [70.4, 455.0], [70.5, 456.0], [70.6, 457.0], [70.7, 457.0], [70.8, 457.0], [70.9, 458.0], [71.0, 459.0], [71.1, 459.0], [71.2, 459.0], [71.3, 460.0], [71.4, 460.0], [71.5, 461.0], [71.6, 461.0], [71.7, 461.0], [71.8, 462.0], [71.9, 463.0], [72.0, 463.0], [72.1, 464.0], [72.2, 464.0], [72.3, 465.0], [72.4, 465.0], [72.5, 466.0], [72.6, 466.0], [72.7, 467.0], [72.8, 467.0], [72.9, 468.0], [73.0, 468.0], [73.1, 469.0], [73.2, 469.0], [73.3, 470.0], [73.4, 470.0], [73.5, 471.0], [73.6, 472.0], [73.7, 472.0], [73.8, 473.0], [73.9, 473.0], [74.0, 474.0], [74.1, 475.0], [74.2, 475.0], [74.3, 476.0], [74.4, 477.0], [74.5, 478.0], [74.6, 478.0], [74.7, 479.0], [74.8, 479.0], [74.9, 480.0], [75.0, 480.0], [75.1, 481.0], [75.2, 481.0], [75.3, 482.0], [75.4, 483.0], [75.5, 483.0], [75.6, 484.0], [75.7, 484.0], [75.8, 485.0], [75.9, 486.0], [76.0, 486.0], [76.1, 486.0], [76.2, 487.0], [76.3, 488.0], [76.4, 488.0], [76.5, 488.0], [76.6, 489.0], [76.7, 489.0], [76.8, 490.0], [76.9, 490.0], [77.0, 491.0], [77.1, 491.0], [77.2, 492.0], [77.3, 492.0], [77.4, 493.0], [77.5, 493.0], [77.6, 494.0], [77.7, 494.0], [77.8, 495.0], [77.9, 495.0], [78.0, 496.0], [78.1, 497.0], [78.2, 497.0], [78.3, 497.0], [78.4, 498.0], [78.5, 499.0], [78.6, 499.0], [78.7, 500.0], [78.8, 501.0], [78.9, 502.0], [79.0, 502.0], [79.1, 503.0], [79.2, 503.0], [79.3, 504.0], [79.4, 504.0], [79.5, 505.0], [79.6, 506.0], [79.7, 506.0], [79.8, 507.0], [79.9, 507.0], [80.0, 508.0], [80.1, 509.0], [80.2, 509.0], [80.3, 510.0], [80.4, 511.0], [80.5, 511.0], [80.6, 512.0], [80.7, 513.0], [80.8, 513.0], [80.9, 514.0], [81.0, 514.0], [81.1, 515.0], [81.2, 516.0], [81.3, 516.0], [81.4, 517.0], [81.5, 518.0], [81.6, 519.0], [81.7, 519.0], [81.8, 520.0], [81.9, 521.0], [82.0, 522.0], [82.1, 522.0], [82.2, 523.0], [82.3, 524.0], [82.4, 525.0], [82.5, 526.0], [82.6, 526.0], [82.7, 527.0], [82.8, 527.0], [82.9, 528.0], [83.0, 529.0], [83.1, 531.0], [83.2, 532.0], [83.3, 532.0], [83.4, 533.0], [83.5, 534.0], [83.6, 534.0], [83.7, 536.0], [83.8, 536.0], [83.9, 537.0], [84.0, 538.0], [84.1, 538.0], [84.2, 539.0], [84.3, 540.0], [84.4, 541.0], [84.5, 542.0], [84.6, 543.0], [84.7, 544.0], [84.8, 545.0], [84.9, 546.0], [85.0, 547.0], [85.1, 548.0], [85.2, 550.0], [85.3, 550.0], [85.4, 552.0], [85.5, 552.0], [85.6, 553.0], [85.7, 554.0], [85.8, 555.0], [85.9, 555.0], [86.0, 556.0], [86.1, 557.0], [86.2, 558.0], [86.3, 559.0], [86.4, 560.0], [86.5, 561.0], [86.6, 561.0], [86.7, 562.0], [86.8, 563.0], [86.9, 564.0], [87.0, 564.0], [87.1, 565.0], [87.2, 566.0], [87.3, 567.0], [87.4, 568.0], [87.5, 569.0], [87.6, 570.0], [87.7, 571.0], [87.8, 573.0], [87.9, 574.0], [88.0, 575.0], [88.1, 576.0], [88.2, 577.0], [88.3, 577.0], [88.4, 579.0], [88.5, 580.0], [88.6, 581.0], [88.7, 583.0], [88.8, 584.0], [88.9, 585.0], [89.0, 586.0], [89.1, 587.0], [89.2, 588.0], [89.3, 589.0], [89.4, 590.0], [89.5, 591.0], [89.6, 593.0], [89.7, 594.0], [89.8, 595.0], [89.9, 596.0], [90.0, 597.0], [90.1, 599.0], [90.2, 600.0], [90.3, 601.0], [90.4, 603.0], [90.5, 604.0], [90.6, 605.0], [90.7, 607.0], [90.8, 608.0], [90.9, 609.0], [91.0, 611.0], [91.1, 611.0], [91.2, 612.0], [91.3, 613.0], [91.4, 614.0], [91.5, 616.0], [91.6, 617.0], [91.7, 618.0], [91.8, 620.0], [91.9, 621.0], [92.0, 622.0], [92.1, 624.0], [92.2, 625.0], [92.3, 626.0], [92.4, 628.0], [92.5, 629.0], [92.6, 630.0], [92.7, 632.0], [92.8, 633.0], [92.9, 634.0], [93.0, 635.0], [93.1, 637.0], [93.2, 638.0], [93.3, 640.0], [93.4, 641.0], [93.5, 642.0], [93.6, 644.0], [93.7, 646.0], [93.8, 648.0], [93.9, 651.0], [94.0, 653.0], [94.1, 655.0], [94.2, 658.0], [94.3, 660.0], [94.4, 661.0], [94.5, 663.0], [94.6, 665.0], [94.7, 668.0], [94.8, 670.0], [94.9, 672.0], [95.0, 675.0], [95.1, 678.0], [95.2, 681.0], [95.3, 685.0], [95.4, 689.0], [95.5, 695.0], [95.6, 700.0], [95.7, 706.0], [95.8, 710.0], [95.9, 713.0], [96.0, 717.0], [96.1, 719.0], [96.2, 723.0], [96.3, 729.0], [96.4, 732.0], [96.5, 737.0], [96.6, 741.0], [96.7, 745.0], [96.8, 748.0], [96.9, 751.0], [97.0, 754.0], [97.1, 757.0], [97.2, 759.0], [97.3, 761.0], [97.4, 763.0], [97.5, 766.0], [97.6, 770.0], [97.7, 773.0], [97.8, 778.0], [97.9, 782.0], [98.0, 788.0], [98.1, 792.0], [98.2, 795.0], [98.3, 808.0], [98.4, 814.0], [98.5, 819.0], [98.6, 824.0], [98.7, 826.0], [98.8, 839.0], [98.9, 855.0], [99.0, 868.0], [99.1, 877.0], [99.2, 887.0], [99.3, 900.0], [99.4, 912.0], [99.5, 932.0], [99.6, 966.0], [99.7, 1045.0], [99.8, 1098.0], [99.9, 1120.0], [100.0, 1145.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 23.0, "minX": 0.0, "maxY": 4926.0, "series": [{"data": [[0.0, 204.0], [1100.0, 26.0], [300.0, 4926.0], [600.0, 755.0], [700.0, 363.0], [100.0, 431.0], [400.0, 3793.0], [200.0, 1524.0], [800.0, 148.0], [900.0, 49.0], [500.0, 1597.0], [1000.0, 23.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2947.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 10892.0, "series": [{"data": [[0.0, 10892.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2947.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 45.980478468899754, "minX": 1.79685984E12, "maxY": 50.0, "series": [{"data": [[1.79685996E12, 49.28126834997066], [1.79685984E12, 45.980478468899754], [1.7968599E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685996E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 36.400000000000006, "minX": 1.0, "maxY": 554.2666666666667, "series": [{"data": [[2.0, 414.0], [3.0, 417.0], [4.0, 423.0], [5.0, 423.0], [6.0, 405.0], [7.0, 423.25], [8.0, 36.400000000000006], [9.0, 112.11999999999999], [10.0, 87.07692307692305], [11.0, 81.65517241379311], [12.0, 91.64000000000001], [13.0, 111.76666666666668], [14.0, 89.57575757575759], [15.0, 113.12000000000002], [16.0, 140.8148148148148], [17.0, 131.6153846153846], [18.0, 174.16666666666663], [19.0, 210.77777777777777], [20.0, 177.74074074074073], [21.0, 137.00000000000003], [22.0, 180.90909090909085], [23.0, 156.27999999999997], [24.0, 177.04347826086953], [25.0, 306.2], [26.0, 422.15384615384613], [27.0, 409.33333333333337], [28.0, 341.4347826086957], [29.0, 196.1428571428571], [30.0, 172.3783783783784], [31.0, 211.6470588235294], [32.0, 359.85714285714283], [33.0, 466.1818181818182], [34.0, 524.090909090909], [35.0, 554.2666666666667], [36.0, 469.9090909090909], [37.0, 332.8], [38.0, 328.81818181818176], [39.0, 324.53333333333325], [40.0, 282.00000000000006], [41.0, 310.9166666666667], [42.0, 348.45454545454544], [43.0, 496.8571428571429], [44.0, 535.4375], [45.0, 456.1153846153846], [46.0, 361.9677419354839], [47.0, 306.44827586206884], [48.0, 315.1], [49.0, 335.6896551724137], [50.0, 428.4890965732094], [1.0, 410.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.393959101091234, 415.63306597297446]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 4967.083333333333, "minX": 1.79685984E12, "maxY": 943222.0166666667, "series": [{"data": [[1.79685996E12, 232429.93333333332], [1.79685984E12, 713105.2], [1.7968599E12, 943222.0166666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685996E12, 4967.083333333333], [1.79685984E12, 15239.583333333334], [1.7968599E12, 20157.083333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685996E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 365.1668899521523, "minX": 1.79685984E12, "maxY": 500.07457428068045, "series": [{"data": [[1.79685996E12, 500.07457428068045], [1.79685984E12, 365.1668899521523], [1.7968599E12, 432.9795977427313]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685996E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 365.1404784688984, "minX": 1.79685984E12, "maxY": 500.0687022900762, "series": [{"data": [[1.79685996E12, 500.0687022900762], [1.79685984E12, 365.1404784688984], [1.7968599E12, 432.97163941542505]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685996E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685984E12, "maxY": 2.2212440191387537, "series": [{"data": [[1.79685996E12, 0.0], [1.79685984E12, 2.2212440191387537], [1.7968599E12, 1.760237302850528]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685996E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 20.0, "minX": 1.79685984E12, "maxY": 1145.0, "series": [{"data": [[1.79685996E12, 883.0], [1.79685984E12, 980.0], [1.7968599E12, 1145.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685996E12, 746.6000000000001], [1.79685984E12, 549.0], [1.7968599E12, 591.8000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685996E12, 854.96], [1.79685984E12, 761.0], [1.7968599E12, 931.7600000000002]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685996E12, 794.0], [1.79685984E12, 627.0], [1.7968599E12, 656.3999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685996E12, 285.0], [1.79685984E12, 20.0], [1.7968599E12, 155.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685996E12, 449.0], [1.79685984E12, 352.0], [1.7968599E12, 407.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685996E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 197.0, "minX": 2.0, "maxY": 1098.5, "series": [{"data": [[2.0, 265.5], [12.0, 408.5], [54.0, 1098.5], [56.0, 875.5], [63.0, 709.0], [67.0, 641.0], [64.0, 706.0], [70.0, 748.0], [71.0, 713.0], [73.0, 552.0], [75.0, 588.0], [79.0, 531.5], [77.0, 621.0], [80.0, 604.0], [87.0, 438.5], [84.0, 557.0], [94.0, 455.5], [93.0, 532.0], [95.0, 387.0], [96.0, 548.0], [97.0, 527.0], [99.0, 398.0], [98.0, 591.0], [105.0, 399.0], [107.0, 448.0], [104.0, 429.5], [106.0, 523.0], [111.0, 405.0], [110.0, 408.0], [109.0, 459.0], [112.0, 309.0], [115.0, 437.5], [114.0, 409.5], [113.0, 419.0], [119.0, 401.0], [118.0, 408.0], [117.0, 418.5], [123.0, 376.0], [122.0, 385.5], [120.0, 411.5], [121.0, 417.0], [125.0, 397.0], [124.0, 416.0], [126.0, 397.0], [132.0, 371.0], [131.0, 387.0], [134.0, 369.0], [130.0, 403.5], [135.0, 382.0], [128.0, 388.0], [139.0, 304.0], [137.0, 377.0], [138.0, 344.0], [143.0, 319.0], [141.0, 344.5], [140.0, 351.0], [136.0, 360.0], [150.0, 338.0], [146.0, 340.0], [148.0, 290.0], [151.0, 354.0], [145.0, 327.0], [152.0, 306.5], [156.0, 317.0], [160.0, 329.5], [167.0, 197.0], [170.0, 305.5], [194.0, 270.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 194.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 197.0, "minX": 2.0, "maxY": 1098.5, "series": [{"data": [[2.0, 263.5], [12.0, 408.5], [54.0, 1098.5], [56.0, 875.5], [63.0, 709.0], [67.0, 641.0], [64.0, 706.0], [70.0, 748.0], [71.0, 713.0], [73.0, 552.0], [75.0, 588.0], [79.0, 531.5], [77.0, 621.0], [80.0, 604.0], [87.0, 438.5], [84.0, 557.0], [94.0, 455.5], [93.0, 532.0], [95.0, 387.0], [96.0, 548.0], [97.0, 527.0], [99.0, 398.0], [98.0, 591.0], [105.0, 399.0], [107.0, 448.0], [104.0, 429.5], [106.0, 523.0], [111.0, 405.0], [110.0, 408.0], [109.0, 459.0], [112.0, 309.0], [115.0, 437.5], [114.0, 409.5], [113.0, 419.0], [119.0, 401.0], [118.0, 408.0], [117.0, 418.5], [123.0, 376.0], [122.0, 385.5], [120.0, 411.5], [121.0, 417.0], [125.0, 397.0], [124.0, 416.0], [126.0, 397.0], [132.0, 371.0], [131.0, 387.0], [134.0, 369.0], [130.0, 403.5], [135.0, 382.0], [128.0, 388.0], [139.0, 304.0], [137.0, 377.0], [138.0, 344.0], [143.0, 319.0], [141.0, 344.5], [140.0, 351.0], [136.0, 360.0], [150.0, 338.0], [146.0, 340.0], [148.0, 289.5], [151.0, 354.0], [145.0, 327.0], [152.0, 306.5], [156.0, 317.0], [160.0, 329.0], [167.0, 197.0], [170.0, 305.5], [194.0, 270.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 194.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 27.55, "minX": 1.79685984E12, "maxY": 115.18333333333334, "series": [{"data": [[1.79685996E12, 27.55], [1.79685984E12, 87.91666666666667], [1.7968599E12, 115.18333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685996E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 28.383333333333333, "minX": 1.79685984E12, "maxY": 115.18333333333334, "series": [{"data": [[1.79685996E12, 28.383333333333333], [1.79685984E12, 87.08333333333333], [1.7968599E12, 115.18333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685996E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 28.383333333333333, "minX": 1.79685984E12, "maxY": 115.18333333333334, "series": [{"data": [[1.79685996E12, 28.383333333333333], [1.79685984E12, 87.08333333333333], [1.7968599E12, 115.18333333333334]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685996E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 28.383333333333333, "minX": 1.79685984E12, "maxY": 115.18333333333334, "series": [{"data": [[1.79685996E12, 28.383333333333333], [1.79685984E12, 87.08333333333333], [1.7968599E12, 115.18333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685996E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

