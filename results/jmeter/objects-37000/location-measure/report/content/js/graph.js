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
        data: {"result": {"minY": 79.0, "minX": 0.0, "maxY": 1171.0, "series": [{"data": [[0.0, 79.0], [0.1, 104.0], [0.2, 119.0], [0.3, 128.0], [0.4, 138.0], [0.5, 151.0], [0.6, 158.0], [0.7, 162.0], [0.8, 174.0], [0.9, 183.0], [1.0, 190.0], [1.1, 195.0], [1.2, 197.0], [1.3, 200.0], [1.4, 202.0], [1.5, 203.0], [1.6, 204.0], [1.7, 205.0], [1.8, 206.0], [1.9, 208.0], [2.0, 209.0], [2.1, 210.0], [2.2, 211.0], [2.3, 211.0], [2.4, 212.0], [2.5, 213.0], [2.6, 213.0], [2.7, 214.0], [2.8, 214.0], [2.9, 215.0], [3.0, 216.0], [3.1, 216.0], [3.2, 217.0], [3.3, 217.0], [3.4, 218.0], [3.5, 218.0], [3.6, 219.0], [3.7, 219.0], [3.8, 220.0], [3.9, 220.0], [4.0, 221.0], [4.1, 221.0], [4.2, 221.0], [4.3, 222.0], [4.4, 222.0], [4.5, 223.0], [4.6, 223.0], [4.7, 224.0], [4.8, 224.0], [4.9, 224.0], [5.0, 225.0], [5.1, 225.0], [5.2, 226.0], [5.3, 226.0], [5.4, 226.0], [5.5, 227.0], [5.6, 227.0], [5.7, 227.0], [5.8, 228.0], [5.9, 228.0], [6.0, 229.0], [6.1, 229.0], [6.2, 230.0], [6.3, 230.0], [6.4, 230.0], [6.5, 231.0], [6.6, 231.0], [6.7, 231.0], [6.8, 231.0], [6.9, 232.0], [7.0, 232.0], [7.1, 232.0], [7.2, 233.0], [7.3, 233.0], [7.4, 233.0], [7.5, 234.0], [7.6, 234.0], [7.7, 234.0], [7.8, 235.0], [7.9, 235.0], [8.0, 236.0], [8.1, 236.0], [8.2, 236.0], [8.3, 236.0], [8.4, 237.0], [8.5, 237.0], [8.6, 237.0], [8.7, 237.0], [8.8, 238.0], [8.9, 238.0], [9.0, 238.0], [9.1, 239.0], [9.2, 239.0], [9.3, 239.0], [9.4, 239.0], [9.5, 240.0], [9.6, 240.0], [9.7, 240.0], [9.8, 240.0], [9.9, 241.0], [10.0, 241.0], [10.1, 241.0], [10.2, 241.0], [10.3, 241.0], [10.4, 242.0], [10.5, 242.0], [10.6, 242.0], [10.7, 242.0], [10.8, 243.0], [10.9, 243.0], [11.0, 243.0], [11.1, 243.0], [11.2, 244.0], [11.3, 244.0], [11.4, 244.0], [11.5, 244.0], [11.6, 244.0], [11.7, 245.0], [11.8, 245.0], [11.9, 245.0], [12.0, 246.0], [12.1, 246.0], [12.2, 246.0], [12.3, 246.0], [12.4, 247.0], [12.5, 247.0], [12.6, 247.0], [12.7, 248.0], [12.8, 248.0], [12.9, 248.0], [13.0, 248.0], [13.1, 249.0], [13.2, 249.0], [13.3, 249.0], [13.4, 249.0], [13.5, 250.0], [13.6, 250.0], [13.7, 250.0], [13.8, 250.0], [13.9, 251.0], [14.0, 251.0], [14.1, 251.0], [14.2, 251.0], [14.3, 251.0], [14.4, 252.0], [14.5, 252.0], [14.6, 252.0], [14.7, 253.0], [14.8, 253.0], [14.9, 253.0], [15.0, 253.0], [15.1, 254.0], [15.2, 254.0], [15.3, 254.0], [15.4, 255.0], [15.5, 255.0], [15.6, 255.0], [15.7, 255.0], [15.8, 255.0], [15.9, 256.0], [16.0, 256.0], [16.1, 256.0], [16.2, 256.0], [16.3, 257.0], [16.4, 257.0], [16.5, 257.0], [16.6, 257.0], [16.7, 257.0], [16.8, 258.0], [16.9, 258.0], [17.0, 258.0], [17.1, 258.0], [17.2, 259.0], [17.3, 259.0], [17.4, 259.0], [17.5, 259.0], [17.6, 259.0], [17.7, 259.0], [17.8, 259.0], [17.9, 260.0], [18.0, 260.0], [18.1, 260.0], [18.2, 260.0], [18.3, 261.0], [18.4, 261.0], [18.5, 261.0], [18.6, 261.0], [18.7, 261.0], [18.8, 262.0], [18.9, 262.0], [19.0, 262.0], [19.1, 262.0], [19.2, 262.0], [19.3, 263.0], [19.4, 263.0], [19.5, 263.0], [19.6, 263.0], [19.7, 263.0], [19.8, 264.0], [19.9, 264.0], [20.0, 264.0], [20.1, 265.0], [20.2, 265.0], [20.3, 265.0], [20.4, 265.0], [20.5, 265.0], [20.6, 266.0], [20.7, 266.0], [20.8, 266.0], [20.9, 266.0], [21.0, 267.0], [21.1, 267.0], [21.2, 267.0], [21.3, 267.0], [21.4, 267.0], [21.5, 268.0], [21.6, 268.0], [21.7, 268.0], [21.8, 269.0], [21.9, 269.0], [22.0, 269.0], [22.1, 269.0], [22.2, 270.0], [22.3, 270.0], [22.4, 270.0], [22.5, 270.0], [22.6, 271.0], [22.7, 271.0], [22.8, 271.0], [22.9, 271.0], [23.0, 271.0], [23.1, 271.0], [23.2, 272.0], [23.3, 272.0], [23.4, 272.0], [23.5, 272.0], [23.6, 273.0], [23.7, 273.0], [23.8, 273.0], [23.9, 273.0], [24.0, 273.0], [24.1, 274.0], [24.2, 274.0], [24.3, 274.0], [24.4, 274.0], [24.5, 275.0], [24.6, 275.0], [24.7, 275.0], [24.8, 276.0], [24.9, 276.0], [25.0, 276.0], [25.1, 276.0], [25.2, 277.0], [25.3, 277.0], [25.4, 277.0], [25.5, 277.0], [25.6, 278.0], [25.7, 278.0], [25.8, 278.0], [25.9, 279.0], [26.0, 279.0], [26.1, 279.0], [26.2, 279.0], [26.3, 280.0], [26.4, 280.0], [26.5, 280.0], [26.6, 280.0], [26.7, 281.0], [26.8, 281.0], [26.9, 281.0], [27.0, 282.0], [27.1, 282.0], [27.2, 282.0], [27.3, 283.0], [27.4, 283.0], [27.5, 283.0], [27.6, 284.0], [27.7, 284.0], [27.8, 284.0], [27.9, 284.0], [28.0, 285.0], [28.1, 285.0], [28.2, 285.0], [28.3, 285.0], [28.4, 286.0], [28.5, 286.0], [28.6, 286.0], [28.7, 286.0], [28.8, 287.0], [28.9, 287.0], [29.0, 287.0], [29.1, 288.0], [29.2, 288.0], [29.3, 288.0], [29.4, 288.0], [29.5, 289.0], [29.6, 289.0], [29.7, 289.0], [29.8, 289.0], [29.9, 290.0], [30.0, 290.0], [30.1, 290.0], [30.2, 290.0], [30.3, 291.0], [30.4, 291.0], [30.5, 291.0], [30.6, 291.0], [30.7, 292.0], [30.8, 292.0], [30.9, 292.0], [31.0, 292.0], [31.1, 292.0], [31.2, 292.0], [31.3, 293.0], [31.4, 293.0], [31.5, 293.0], [31.6, 294.0], [31.7, 294.0], [31.8, 294.0], [31.9, 294.0], [32.0, 294.0], [32.1, 294.0], [32.2, 295.0], [32.3, 295.0], [32.4, 295.0], [32.5, 295.0], [32.6, 296.0], [32.7, 296.0], [32.8, 296.0], [32.9, 297.0], [33.0, 297.0], [33.1, 297.0], [33.2, 297.0], [33.3, 298.0], [33.4, 298.0], [33.5, 298.0], [33.6, 298.0], [33.7, 299.0], [33.8, 299.0], [33.9, 299.0], [34.0, 299.0], [34.1, 299.0], [34.2, 300.0], [34.3, 300.0], [34.4, 300.0], [34.5, 300.0], [34.6, 301.0], [34.7, 301.0], [34.8, 301.0], [34.9, 301.0], [35.0, 302.0], [35.1, 302.0], [35.2, 302.0], [35.3, 302.0], [35.4, 303.0], [35.5, 303.0], [35.6, 303.0], [35.7, 303.0], [35.8, 304.0], [35.9, 304.0], [36.0, 304.0], [36.1, 305.0], [36.2, 305.0], [36.3, 305.0], [36.4, 306.0], [36.5, 306.0], [36.6, 306.0], [36.7, 307.0], [36.8, 307.0], [36.9, 307.0], [37.0, 308.0], [37.1, 308.0], [37.2, 308.0], [37.3, 309.0], [37.4, 309.0], [37.5, 309.0], [37.6, 310.0], [37.7, 310.0], [37.8, 310.0], [37.9, 311.0], [38.0, 311.0], [38.1, 311.0], [38.2, 312.0], [38.3, 312.0], [38.4, 312.0], [38.5, 312.0], [38.6, 313.0], [38.7, 313.0], [38.8, 314.0], [38.9, 314.0], [39.0, 314.0], [39.1, 315.0], [39.2, 315.0], [39.3, 316.0], [39.4, 316.0], [39.5, 316.0], [39.6, 317.0], [39.7, 317.0], [39.8, 318.0], [39.9, 318.0], [40.0, 318.0], [40.1, 319.0], [40.2, 319.0], [40.3, 319.0], [40.4, 319.0], [40.5, 320.0], [40.6, 320.0], [40.7, 320.0], [40.8, 321.0], [40.9, 321.0], [41.0, 321.0], [41.1, 322.0], [41.2, 322.0], [41.3, 322.0], [41.4, 322.0], [41.5, 323.0], [41.6, 323.0], [41.7, 323.0], [41.8, 324.0], [41.9, 324.0], [42.0, 324.0], [42.1, 325.0], [42.2, 325.0], [42.3, 325.0], [42.4, 326.0], [42.5, 326.0], [42.6, 326.0], [42.7, 327.0], [42.8, 327.0], [42.9, 327.0], [43.0, 327.0], [43.1, 328.0], [43.2, 328.0], [43.3, 328.0], [43.4, 329.0], [43.5, 329.0], [43.6, 330.0], [43.7, 330.0], [43.8, 330.0], [43.9, 331.0], [44.0, 331.0], [44.1, 331.0], [44.2, 332.0], [44.3, 332.0], [44.4, 332.0], [44.5, 333.0], [44.6, 333.0], [44.7, 334.0], [44.8, 334.0], [44.9, 335.0], [45.0, 335.0], [45.1, 335.0], [45.2, 336.0], [45.3, 336.0], [45.4, 337.0], [45.5, 337.0], [45.6, 338.0], [45.7, 338.0], [45.8, 338.0], [45.9, 339.0], [46.0, 339.0], [46.1, 340.0], [46.2, 340.0], [46.3, 340.0], [46.4, 341.0], [46.5, 341.0], [46.6, 342.0], [46.7, 342.0], [46.8, 342.0], [46.9, 343.0], [47.0, 343.0], [47.1, 344.0], [47.2, 344.0], [47.3, 344.0], [47.4, 345.0], [47.5, 345.0], [47.6, 346.0], [47.7, 346.0], [47.8, 346.0], [47.9, 347.0], [48.0, 347.0], [48.1, 348.0], [48.2, 348.0], [48.3, 349.0], [48.4, 349.0], [48.5, 350.0], [48.6, 350.0], [48.7, 351.0], [48.8, 351.0], [48.9, 352.0], [49.0, 352.0], [49.1, 353.0], [49.2, 353.0], [49.3, 353.0], [49.4, 354.0], [49.5, 354.0], [49.6, 355.0], [49.7, 355.0], [49.8, 356.0], [49.9, 356.0], [50.0, 357.0], [50.1, 357.0], [50.2, 357.0], [50.3, 358.0], [50.4, 358.0], [50.5, 359.0], [50.6, 359.0], [50.7, 359.0], [50.8, 360.0], [50.9, 360.0], [51.0, 360.0], [51.1, 361.0], [51.2, 361.0], [51.3, 361.0], [51.4, 362.0], [51.5, 362.0], [51.6, 363.0], [51.7, 363.0], [51.8, 363.0], [51.9, 364.0], [52.0, 364.0], [52.1, 365.0], [52.2, 366.0], [52.3, 366.0], [52.4, 367.0], [52.5, 367.0], [52.6, 368.0], [52.7, 369.0], [52.8, 369.0], [52.9, 370.0], [53.0, 370.0], [53.1, 370.0], [53.2, 371.0], [53.3, 372.0], [53.4, 372.0], [53.5, 373.0], [53.6, 374.0], [53.7, 374.0], [53.8, 374.0], [53.9, 375.0], [54.0, 375.0], [54.1, 376.0], [54.2, 377.0], [54.3, 377.0], [54.4, 378.0], [54.5, 378.0], [54.6, 379.0], [54.7, 379.0], [54.8, 380.0], [54.9, 380.0], [55.0, 381.0], [55.1, 382.0], [55.2, 382.0], [55.3, 383.0], [55.4, 383.0], [55.5, 384.0], [55.6, 384.0], [55.7, 384.0], [55.8, 385.0], [55.9, 385.0], [56.0, 385.0], [56.1, 386.0], [56.2, 386.0], [56.3, 387.0], [56.4, 387.0], [56.5, 388.0], [56.6, 388.0], [56.7, 389.0], [56.8, 389.0], [56.9, 390.0], [57.0, 390.0], [57.1, 391.0], [57.2, 392.0], [57.3, 392.0], [57.4, 393.0], [57.5, 394.0], [57.6, 394.0], [57.7, 395.0], [57.8, 396.0], [57.9, 396.0], [58.0, 397.0], [58.1, 398.0], [58.2, 399.0], [58.3, 399.0], [58.4, 400.0], [58.5, 401.0], [58.6, 401.0], [58.7, 402.0], [58.8, 403.0], [58.9, 403.0], [59.0, 404.0], [59.1, 404.0], [59.2, 405.0], [59.3, 406.0], [59.4, 406.0], [59.5, 407.0], [59.6, 407.0], [59.7, 408.0], [59.8, 409.0], [59.9, 409.0], [60.0, 411.0], [60.1, 412.0], [60.2, 413.0], [60.3, 414.0], [60.4, 414.0], [60.5, 415.0], [60.6, 416.0], [60.7, 416.0], [60.8, 417.0], [60.9, 418.0], [61.0, 419.0], [61.1, 419.0], [61.2, 420.0], [61.3, 420.0], [61.4, 421.0], [61.5, 422.0], [61.6, 422.0], [61.7, 423.0], [61.8, 424.0], [61.9, 424.0], [62.0, 425.0], [62.1, 425.0], [62.2, 426.0], [62.3, 427.0], [62.4, 427.0], [62.5, 428.0], [62.6, 429.0], [62.7, 429.0], [62.8, 430.0], [62.9, 430.0], [63.0, 431.0], [63.1, 432.0], [63.2, 432.0], [63.3, 433.0], [63.4, 434.0], [63.5, 435.0], [63.6, 435.0], [63.7, 436.0], [63.8, 437.0], [63.9, 437.0], [64.0, 438.0], [64.1, 438.0], [64.2, 438.0], [64.3, 439.0], [64.4, 440.0], [64.5, 440.0], [64.6, 441.0], [64.7, 442.0], [64.8, 442.0], [64.9, 442.0], [65.0, 443.0], [65.1, 444.0], [65.2, 444.0], [65.3, 445.0], [65.4, 445.0], [65.5, 446.0], [65.6, 447.0], [65.7, 447.0], [65.8, 447.0], [65.9, 448.0], [66.0, 448.0], [66.1, 449.0], [66.2, 449.0], [66.3, 450.0], [66.4, 450.0], [66.5, 451.0], [66.6, 452.0], [66.7, 453.0], [66.8, 453.0], [66.9, 453.0], [67.0, 454.0], [67.1, 454.0], [67.2, 455.0], [67.3, 455.0], [67.4, 456.0], [67.5, 457.0], [67.6, 458.0], [67.7, 458.0], [67.8, 459.0], [67.9, 460.0], [68.0, 460.0], [68.1, 461.0], [68.2, 462.0], [68.3, 463.0], [68.4, 463.0], [68.5, 464.0], [68.6, 465.0], [68.7, 465.0], [68.8, 466.0], [68.9, 466.0], [69.0, 467.0], [69.1, 468.0], [69.2, 469.0], [69.3, 470.0], [69.4, 470.0], [69.5, 471.0], [69.6, 472.0], [69.7, 472.0], [69.8, 473.0], [69.9, 473.0], [70.0, 474.0], [70.1, 475.0], [70.2, 475.0], [70.3, 476.0], [70.4, 476.0], [70.5, 477.0], [70.6, 477.0], [70.7, 478.0], [70.8, 478.0], [70.9, 479.0], [71.0, 480.0], [71.1, 480.0], [71.2, 481.0], [71.3, 482.0], [71.4, 482.0], [71.5, 483.0], [71.6, 484.0], [71.7, 485.0], [71.8, 485.0], [71.9, 486.0], [72.0, 486.0], [72.1, 487.0], [72.2, 487.0], [72.3, 488.0], [72.4, 489.0], [72.5, 489.0], [72.6, 490.0], [72.7, 491.0], [72.8, 491.0], [72.9, 492.0], [73.0, 493.0], [73.1, 493.0], [73.2, 494.0], [73.3, 495.0], [73.4, 495.0], [73.5, 496.0], [73.6, 496.0], [73.7, 497.0], [73.8, 497.0], [73.9, 498.0], [74.0, 498.0], [74.1, 499.0], [74.2, 499.0], [74.3, 500.0], [74.4, 500.0], [74.5, 501.0], [74.6, 502.0], [74.7, 502.0], [74.8, 503.0], [74.9, 504.0], [75.0, 504.0], [75.1, 505.0], [75.2, 506.0], [75.3, 506.0], [75.4, 507.0], [75.5, 508.0], [75.6, 509.0], [75.7, 510.0], [75.8, 510.0], [75.9, 511.0], [76.0, 512.0], [76.1, 513.0], [76.2, 513.0], [76.3, 514.0], [76.4, 515.0], [76.5, 516.0], [76.6, 516.0], [76.7, 517.0], [76.8, 518.0], [76.9, 519.0], [77.0, 520.0], [77.1, 520.0], [77.2, 521.0], [77.3, 522.0], [77.4, 523.0], [77.5, 524.0], [77.6, 525.0], [77.7, 526.0], [77.8, 527.0], [77.9, 527.0], [78.0, 528.0], [78.1, 529.0], [78.2, 529.0], [78.3, 530.0], [78.4, 530.0], [78.5, 531.0], [78.6, 532.0], [78.7, 532.0], [78.8, 533.0], [78.9, 534.0], [79.0, 535.0], [79.1, 535.0], [79.2, 536.0], [79.3, 536.0], [79.4, 537.0], [79.5, 537.0], [79.6, 538.0], [79.7, 538.0], [79.8, 539.0], [79.9, 539.0], [80.0, 540.0], [80.1, 541.0], [80.2, 541.0], [80.3, 542.0], [80.4, 542.0], [80.5, 543.0], [80.6, 544.0], [80.7, 545.0], [80.8, 546.0], [80.9, 547.0], [81.0, 548.0], [81.1, 549.0], [81.2, 549.0], [81.3, 551.0], [81.4, 552.0], [81.5, 553.0], [81.6, 554.0], [81.7, 555.0], [81.8, 555.0], [81.9, 556.0], [82.0, 557.0], [82.1, 557.0], [82.2, 558.0], [82.3, 559.0], [82.4, 560.0], [82.5, 561.0], [82.6, 563.0], [82.7, 563.0], [82.8, 564.0], [82.9, 564.0], [83.0, 565.0], [83.1, 566.0], [83.2, 567.0], [83.3, 568.0], [83.4, 569.0], [83.5, 570.0], [83.6, 572.0], [83.7, 573.0], [83.8, 574.0], [83.9, 575.0], [84.0, 576.0], [84.1, 577.0], [84.2, 579.0], [84.3, 580.0], [84.4, 581.0], [84.5, 582.0], [84.6, 583.0], [84.7, 584.0], [84.8, 585.0], [84.9, 586.0], [85.0, 587.0], [85.1, 588.0], [85.2, 589.0], [85.3, 590.0], [85.4, 591.0], [85.5, 592.0], [85.6, 593.0], [85.7, 594.0], [85.8, 594.0], [85.9, 595.0], [86.0, 596.0], [86.1, 597.0], [86.2, 597.0], [86.3, 598.0], [86.4, 599.0], [86.5, 600.0], [86.6, 601.0], [86.7, 601.0], [86.8, 602.0], [86.9, 603.0], [87.0, 603.0], [87.1, 604.0], [87.2, 606.0], [87.3, 607.0], [87.4, 608.0], [87.5, 609.0], [87.6, 609.0], [87.7, 610.0], [87.8, 611.0], [87.9, 612.0], [88.0, 613.0], [88.1, 614.0], [88.2, 614.0], [88.3, 615.0], [88.4, 616.0], [88.5, 617.0], [88.6, 617.0], [88.7, 618.0], [88.8, 619.0], [88.9, 620.0], [89.0, 621.0], [89.1, 622.0], [89.2, 623.0], [89.3, 624.0], [89.4, 625.0], [89.5, 626.0], [89.6, 627.0], [89.7, 627.0], [89.8, 628.0], [89.9, 629.0], [90.0, 630.0], [90.1, 632.0], [90.2, 633.0], [90.3, 634.0], [90.4, 636.0], [90.5, 637.0], [90.6, 638.0], [90.7, 639.0], [90.8, 640.0], [90.9, 642.0], [91.0, 643.0], [91.1, 644.0], [91.2, 645.0], [91.3, 646.0], [91.4, 648.0], [91.5, 649.0], [91.6, 649.0], [91.7, 651.0], [91.8, 652.0], [91.9, 654.0], [92.0, 655.0], [92.1, 657.0], [92.2, 659.0], [92.3, 660.0], [92.4, 661.0], [92.5, 663.0], [92.6, 665.0], [92.7, 666.0], [92.8, 667.0], [92.9, 668.0], [93.0, 670.0], [93.1, 671.0], [93.2, 671.0], [93.3, 673.0], [93.4, 674.0], [93.5, 675.0], [93.6, 677.0], [93.7, 679.0], [93.8, 679.0], [93.9, 680.0], [94.0, 682.0], [94.1, 683.0], [94.2, 686.0], [94.3, 688.0], [94.4, 691.0], [94.5, 695.0], [94.6, 700.0], [94.7, 704.0], [94.8, 708.0], [94.9, 711.0], [95.0, 714.0], [95.1, 716.0], [95.2, 719.0], [95.3, 721.0], [95.4, 724.0], [95.5, 726.0], [95.6, 731.0], [95.7, 734.0], [95.8, 736.0], [95.9, 739.0], [96.0, 741.0], [96.1, 744.0], [96.2, 749.0], [96.3, 750.0], [96.4, 752.0], [96.5, 754.0], [96.6, 755.0], [96.7, 757.0], [96.8, 761.0], [96.9, 762.0], [97.0, 764.0], [97.1, 766.0], [97.2, 768.0], [97.3, 770.0], [97.4, 773.0], [97.5, 775.0], [97.6, 778.0], [97.7, 781.0], [97.8, 783.0], [97.9, 786.0], [98.0, 791.0], [98.1, 796.0], [98.2, 807.0], [98.3, 819.0], [98.4, 838.0], [98.5, 845.0], [98.6, 859.0], [98.7, 871.0], [98.8, 882.0], [98.9, 891.0], [99.0, 897.0], [99.1, 930.0], [99.2, 936.0], [99.3, 950.0], [99.4, 984.0], [99.5, 1012.0], [99.6, 1023.0], [99.7, 1036.0], [99.8, 1065.0], [99.9, 1100.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 11.0, "minX": 0.0, "maxY": 4677.0, "series": [{"data": [[0.0, 11.0], [1100.0, 16.0], [300.0, 3438.0], [600.0, 1152.0], [700.0, 506.0], [800.0, 121.0], [400.0, 2263.0], [100.0, 168.0], [200.0, 4677.0], [900.0, 63.0], [500.0, 1738.0], [1000.0, 63.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3638.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 10578.0, "series": [{"data": [[0.0, 10578.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3638.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 47.270072992700605, "minX": 1.79684388E12, "maxY": 50.0, "series": [{"data": [[1.79684394E12, 50.0], [1.796844E12, 49.41142303969022], [1.79684388E12, 47.270072992700605]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796844E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 148.2058823529412, "minX": 1.0, "maxY": 635.8636363636365, "series": [{"data": [[32.0, 598.9333333333334], [33.0, 369.7407407407408], [2.0, 241.0], [34.0, 265.1481481481481], [35.0, 266.78571428571433], [36.0, 276.93333333333334], [37.0, 353.8], [38.0, 553.5], [39.0, 492.8571428571431], [40.0, 322.52], [41.0, 304.58064516129025], [42.0, 260.8064516129032], [43.0, 280.3888888888888], [44.0, 399.66666666666663], [45.0, 591.8], [46.0, 635.8636363636365], [47.0, 440.85185185185185], [48.0, 366.4], [49.0, 344.80769230769226], [3.0, 241.0], [50.0, 408.649788403], [4.0, 243.0], [6.0, 259.0], [9.0, 609.2222222222222], [11.0, 186.2], [12.0, 158.30769230769232], [13.0, 179.4], [14.0, 194.6], [15.0, 265.00000000000006], [16.0, 181.11111111111111], [1.0, 237.0], [17.0, 326.4], [18.0, 460.53846153846155], [19.0, 289.42857142857144], [20.0, 331.6363636363636], [21.0, 193.59375000000006], [22.0, 148.2058823529412], [23.0, 211.33333333333334], [24.0, 363.8], [25.0, 482.3157894736843], [26.0, 267.99999999999994], [27.0, 226.37931034482756], [28.0, 197.4074074074074], [29.0, 239.92857142857142], [30.0, 358.875], [31.0, 518.7]], "isOverall": false, "label": "location", "isController": false}, {"data": [[49.01997749015192, 404.30951041080425]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6129.133333333333, "minX": 1.79684388E12, "maxY": 34562.26666666667, "series": [{"data": [[1.79684394E12, 34562.26666666667], [1.796844E12, 9529.95], [1.79684388E12, 21488.233333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684394E12, 22226.266666666666], [1.796844E12, 6129.133333333333], [1.79684388E12, 13818.733333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796844E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 349.68538238141406, "minX": 1.79684388E12, "maxY": 436.26019750966026, "series": [{"data": [[1.79684394E12, 399.508008542446], [1.796844E12, 349.68538238141406], [1.79684388E12, 436.26019750966026]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796844E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 349.68199419167445, "minX": 1.79684388E12, "maxY": 436.23142979819715, "series": [{"data": [[1.79684394E12, 399.49572877736324], [1.796844E12, 349.68199419167445], [1.79684388E12, 436.23142979819715]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796844E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684388E12, "maxY": 3.132030914555589, "series": [{"data": [[1.79684394E12, 1.5986385477843086], [1.796844E12, 0.0], [1.79684388E12, 3.132030914555589]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796844E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 79.0, "minX": 1.79684388E12, "maxY": 1171.0, "series": [{"data": [[1.79684394E12, 935.0], [1.796844E12, 752.0], [1.79684388E12, 1171.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684394E12, 612.6999999999998], [1.796844E12, 527.5999999999999], [1.79684388E12, 730.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684394E12, 767.0], [1.796844E12, 688.0], [1.79684388E12, 1032.4099999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684394E12, 669.0], [1.796844E12, 607.2999999999997], [1.79684388E12, 827.1000000000004]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684394E12, 183.0], [1.796844E12, 186.0], [1.79684388E12, 79.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684394E12, 363.5], [1.796844E12, 311.0], [1.79684388E12, 363.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796844E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 158.0, "minX": 9.0, "maxY": 980.5, "series": [{"data": [[9.0, 756.0], [38.0, 864.0], [48.0, 264.5], [50.0, 980.5], [60.0, 158.0], [69.0, 677.0], [68.0, 645.0], [72.0, 634.0], [75.0, 467.5], [77.0, 648.0], [78.0, 280.5], [82.0, 583.0], [81.0, 641.5], [86.0, 539.0], [84.0, 741.0], [85.0, 564.0], [90.0, 159.5], [88.0, 481.5], [89.0, 304.0], [91.0, 527.0], [95.0, 515.0], [93.0, 439.0], [92.0, 478.0], [98.0, 399.0], [100.0, 356.5], [102.0, 291.0], [103.0, 496.0], [104.0, 360.0], [107.0, 529.0], [105.0, 538.0], [111.0, 368.0], [108.0, 463.0], [110.0, 383.5], [112.0, 412.0], [115.0, 386.0], [113.0, 487.5], [114.0, 321.0], [118.0, 337.0], [119.0, 456.5], [116.0, 436.5], [117.0, 304.0], [122.0, 369.0], [121.0, 361.5], [124.0, 343.0], [125.0, 343.5], [127.0, 389.0], [130.0, 321.5], [129.0, 422.0], [128.0, 261.0], [132.0, 350.0], [131.0, 349.0], [141.0, 334.0], [136.0, 368.0], [138.0, 423.5], [137.0, 323.0], [143.0, 306.0], [145.0, 343.0], [149.0, 341.0], [150.0, 266.0], [146.0, 306.0], [144.0, 327.0], [148.0, 317.0], [154.0, 301.0], [152.0, 282.0], [157.0, 291.0], [155.0, 281.0], [153.0, 284.0], [166.0, 270.5], [167.0, 279.0], [160.0, 306.0], [162.0, 240.5], [163.0, 251.0], [168.0, 273.0], [171.0, 272.0], [178.0, 270.5], [184.0, 268.0], [188.0, 236.5], [195.0, 241.0], [206.0, 250.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 158.0, "minX": 9.0, "maxY": 980.5, "series": [{"data": [[9.0, 748.0], [38.0, 864.0], [48.0, 264.5], [50.0, 980.5], [60.0, 158.0], [69.0, 677.0], [68.0, 645.0], [72.0, 634.0], [75.0, 467.5], [77.0, 648.0], [78.0, 280.5], [82.0, 583.0], [81.0, 641.5], [86.0, 539.0], [84.0, 741.0], [85.0, 564.0], [90.0, 159.5], [88.0, 481.5], [89.0, 304.0], [91.0, 527.0], [95.0, 515.0], [93.0, 439.0], [92.0, 478.0], [98.0, 399.0], [100.0, 356.5], [102.0, 291.0], [103.0, 496.0], [104.0, 360.0], [107.0, 529.0], [105.0, 538.0], [111.0, 368.0], [108.0, 463.0], [110.0, 383.5], [112.0, 412.0], [115.0, 386.0], [113.0, 487.5], [114.0, 321.0], [118.0, 337.0], [119.0, 456.5], [116.0, 436.5], [117.0, 304.0], [122.0, 369.0], [121.0, 361.5], [124.0, 343.0], [125.0, 343.5], [127.0, 389.0], [130.0, 321.5], [129.0, 422.0], [128.0, 261.0], [132.0, 350.0], [131.0, 349.0], [141.0, 334.0], [136.0, 368.0], [138.0, 423.5], [137.0, 323.0], [143.0, 306.0], [145.0, 343.0], [149.0, 341.0], [150.0, 266.0], [146.0, 306.0], [144.0, 327.0], [148.0, 317.0], [154.0, 300.5], [152.0, 282.0], [157.0, 291.0], [155.0, 281.0], [153.0, 284.0], [166.0, 270.5], [167.0, 279.0], [160.0, 306.0], [162.0, 240.5], [163.0, 251.0], [168.0, 273.0], [171.0, 272.0], [178.0, 270.5], [184.0, 268.0], [188.0, 236.5], [195.0, 241.0], [206.0, 250.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 33.61666666666667, "minX": 1.79684388E12, "maxY": 124.85, "series": [{"data": [[1.79684394E12, 124.85], [1.796844E12, 33.61666666666667], [1.79684388E12, 78.46666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796844E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 34.43333333333333, "minX": 1.79684388E12, "maxY": 124.86666666666666, "series": [{"data": [[1.79684394E12, 124.86666666666666], [1.796844E12, 34.43333333333333], [1.79684388E12, 77.63333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796844E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 34.43333333333333, "minX": 1.79684388E12, "maxY": 124.86666666666666, "series": [{"data": [[1.79684394E12, 124.86666666666666], [1.796844E12, 34.43333333333333], [1.79684388E12, 77.63333333333334]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796844E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 34.43333333333333, "minX": 1.79684388E12, "maxY": 124.86666666666666, "series": [{"data": [[1.79684394E12, 124.86666666666666], [1.796844E12, 34.43333333333333], [1.79684388E12, 77.63333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796844E12, "title": "Total Transactions Per Second"}},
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

