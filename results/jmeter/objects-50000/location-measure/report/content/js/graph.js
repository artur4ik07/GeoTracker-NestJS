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
        data: {"result": {"minY": 14.0, "minX": 0.0, "maxY": 3123.0, "series": [{"data": [[0.0, 14.0], [0.1, 49.0], [0.2, 56.0], [0.3, 72.0], [0.4, 82.0], [0.5, 89.0], [0.6, 93.0], [0.7, 99.0], [0.8, 104.0], [0.9, 108.0], [1.0, 113.0], [1.1, 121.0], [1.2, 127.0], [1.3, 134.0], [1.4, 141.0], [1.5, 147.0], [1.6, 155.0], [1.7, 162.0], [1.8, 168.0], [1.9, 174.0], [2.0, 183.0], [2.1, 190.0], [2.2, 198.0], [2.3, 201.0], [2.4, 203.0], [2.5, 207.0], [2.6, 209.0], [2.7, 213.0], [2.8, 217.0], [2.9, 220.0], [3.0, 222.0], [3.1, 224.0], [3.2, 225.0], [3.3, 226.0], [3.4, 227.0], [3.5, 228.0], [3.6, 229.0], [3.7, 231.0], [3.8, 233.0], [3.9, 234.0], [4.0, 235.0], [4.1, 236.0], [4.2, 237.0], [4.3, 239.0], [4.4, 239.0], [4.5, 240.0], [4.6, 241.0], [4.7, 242.0], [4.8, 242.0], [4.9, 243.0], [5.0, 244.0], [5.1, 245.0], [5.2, 246.0], [5.3, 246.0], [5.4, 247.0], [5.5, 248.0], [5.6, 248.0], [5.7, 249.0], [5.8, 250.0], [5.9, 251.0], [6.0, 252.0], [6.1, 252.0], [6.2, 253.0], [6.3, 253.0], [6.4, 254.0], [6.5, 254.0], [6.6, 255.0], [6.7, 255.0], [6.8, 255.0], [6.9, 256.0], [7.0, 256.0], [7.1, 257.0], [7.2, 257.0], [7.3, 258.0], [7.4, 258.0], [7.5, 258.0], [7.6, 259.0], [7.7, 259.0], [7.8, 259.0], [7.9, 260.0], [8.0, 260.0], [8.1, 260.0], [8.2, 261.0], [8.3, 261.0], [8.4, 261.0], [8.5, 262.0], [8.6, 262.0], [8.7, 262.0], [8.8, 262.0], [8.9, 263.0], [9.0, 263.0], [9.1, 263.0], [9.2, 264.0], [9.3, 264.0], [9.4, 264.0], [9.5, 264.0], [9.6, 265.0], [9.7, 265.0], [9.8, 265.0], [9.9, 265.0], [10.0, 266.0], [10.1, 266.0], [10.2, 266.0], [10.3, 266.0], [10.4, 267.0], [10.5, 267.0], [10.6, 267.0], [10.7, 267.0], [10.8, 268.0], [10.9, 268.0], [11.0, 268.0], [11.1, 269.0], [11.2, 269.0], [11.3, 269.0], [11.4, 270.0], [11.5, 270.0], [11.6, 270.0], [11.7, 271.0], [11.8, 271.0], [11.9, 271.0], [12.0, 272.0], [12.1, 272.0], [12.2, 273.0], [12.3, 273.0], [12.4, 273.0], [12.5, 274.0], [12.6, 274.0], [12.7, 274.0], [12.8, 275.0], [12.9, 275.0], [13.0, 276.0], [13.1, 276.0], [13.2, 276.0], [13.3, 277.0], [13.4, 277.0], [13.5, 277.0], [13.6, 278.0], [13.7, 278.0], [13.8, 278.0], [13.9, 278.0], [14.0, 279.0], [14.1, 279.0], [14.2, 279.0], [14.3, 279.0], [14.4, 280.0], [14.5, 280.0], [14.6, 280.0], [14.7, 280.0], [14.8, 280.0], [14.9, 281.0], [15.0, 281.0], [15.1, 281.0], [15.2, 281.0], [15.3, 281.0], [15.4, 282.0], [15.5, 282.0], [15.6, 282.0], [15.7, 282.0], [15.8, 282.0], [15.9, 283.0], [16.0, 283.0], [16.1, 283.0], [16.2, 283.0], [16.3, 284.0], [16.4, 284.0], [16.5, 284.0], [16.6, 285.0], [16.7, 285.0], [16.8, 285.0], [16.9, 285.0], [17.0, 286.0], [17.1, 286.0], [17.2, 286.0], [17.3, 286.0], [17.4, 286.0], [17.5, 287.0], [17.6, 287.0], [17.7, 287.0], [17.8, 287.0], [17.9, 288.0], [18.0, 288.0], [18.1, 288.0], [18.2, 288.0], [18.3, 289.0], [18.4, 289.0], [18.5, 289.0], [18.6, 289.0], [18.7, 289.0], [18.8, 290.0], [18.9, 290.0], [19.0, 290.0], [19.1, 290.0], [19.2, 291.0], [19.3, 291.0], [19.4, 291.0], [19.5, 291.0], [19.6, 292.0], [19.7, 292.0], [19.8, 292.0], [19.9, 292.0], [20.0, 292.0], [20.1, 293.0], [20.2, 293.0], [20.3, 293.0], [20.4, 293.0], [20.5, 294.0], [20.6, 294.0], [20.7, 294.0], [20.8, 294.0], [20.9, 295.0], [21.0, 295.0], [21.1, 295.0], [21.2, 295.0], [21.3, 296.0], [21.4, 296.0], [21.5, 296.0], [21.6, 296.0], [21.7, 297.0], [21.8, 297.0], [21.9, 297.0], [22.0, 297.0], [22.1, 298.0], [22.2, 298.0], [22.3, 298.0], [22.4, 299.0], [22.5, 299.0], [22.6, 299.0], [22.7, 299.0], [22.8, 300.0], [22.9, 300.0], [23.0, 300.0], [23.1, 300.0], [23.2, 301.0], [23.3, 301.0], [23.4, 301.0], [23.5, 301.0], [23.6, 302.0], [23.7, 302.0], [23.8, 302.0], [23.9, 302.0], [24.0, 303.0], [24.1, 303.0], [24.2, 303.0], [24.3, 304.0], [24.4, 304.0], [24.5, 304.0], [24.6, 304.0], [24.7, 304.0], [24.8, 305.0], [24.9, 305.0], [25.0, 305.0], [25.1, 305.0], [25.2, 306.0], [25.3, 306.0], [25.4, 306.0], [25.5, 307.0], [25.6, 307.0], [25.7, 307.0], [25.8, 307.0], [25.9, 308.0], [26.0, 308.0], [26.1, 308.0], [26.2, 309.0], [26.3, 309.0], [26.4, 309.0], [26.5, 310.0], [26.6, 310.0], [26.7, 310.0], [26.8, 311.0], [26.9, 311.0], [27.0, 311.0], [27.1, 312.0], [27.2, 312.0], [27.3, 312.0], [27.4, 313.0], [27.5, 313.0], [27.6, 313.0], [27.7, 314.0], [27.8, 314.0], [27.9, 314.0], [28.0, 315.0], [28.1, 315.0], [28.2, 315.0], [28.3, 316.0], [28.4, 316.0], [28.5, 316.0], [28.6, 317.0], [28.7, 317.0], [28.8, 317.0], [28.9, 318.0], [29.0, 318.0], [29.1, 318.0], [29.2, 319.0], [29.3, 319.0], [29.4, 319.0], [29.5, 320.0], [29.6, 320.0], [29.7, 321.0], [29.8, 321.0], [29.9, 321.0], [30.0, 321.0], [30.1, 322.0], [30.2, 322.0], [30.3, 323.0], [30.4, 323.0], [30.5, 323.0], [30.6, 324.0], [30.7, 324.0], [30.8, 325.0], [30.9, 325.0], [31.0, 326.0], [31.1, 326.0], [31.2, 327.0], [31.3, 327.0], [31.4, 328.0], [31.5, 328.0], [31.6, 329.0], [31.7, 330.0], [31.8, 330.0], [31.9, 331.0], [32.0, 331.0], [32.1, 332.0], [32.2, 332.0], [32.3, 333.0], [32.4, 333.0], [32.5, 334.0], [32.6, 334.0], [32.7, 335.0], [32.8, 335.0], [32.9, 336.0], [33.0, 336.0], [33.1, 337.0], [33.2, 338.0], [33.3, 339.0], [33.4, 339.0], [33.5, 340.0], [33.6, 340.0], [33.7, 341.0], [33.8, 341.0], [33.9, 342.0], [34.0, 342.0], [34.1, 342.0], [34.2, 343.0], [34.3, 343.0], [34.4, 344.0], [34.5, 344.0], [34.6, 345.0], [34.7, 345.0], [34.8, 346.0], [34.9, 346.0], [35.0, 347.0], [35.1, 347.0], [35.2, 348.0], [35.3, 348.0], [35.4, 349.0], [35.5, 349.0], [35.6, 349.0], [35.7, 350.0], [35.8, 350.0], [35.9, 351.0], [36.0, 351.0], [36.1, 352.0], [36.2, 352.0], [36.3, 353.0], [36.4, 353.0], [36.5, 354.0], [36.6, 354.0], [36.7, 354.0], [36.8, 355.0], [36.9, 355.0], [37.0, 356.0], [37.1, 356.0], [37.2, 357.0], [37.3, 357.0], [37.4, 358.0], [37.5, 358.0], [37.6, 359.0], [37.7, 359.0], [37.8, 359.0], [37.9, 360.0], [38.0, 361.0], [38.1, 361.0], [38.2, 361.0], [38.3, 362.0], [38.4, 362.0], [38.5, 362.0], [38.6, 363.0], [38.7, 363.0], [38.8, 364.0], [38.9, 364.0], [39.0, 365.0], [39.1, 365.0], [39.2, 366.0], [39.3, 366.0], [39.4, 367.0], [39.5, 367.0], [39.6, 367.0], [39.7, 368.0], [39.8, 369.0], [39.9, 369.0], [40.0, 369.0], [40.1, 370.0], [40.2, 370.0], [40.3, 370.0], [40.4, 371.0], [40.5, 371.0], [40.6, 372.0], [40.7, 372.0], [40.8, 372.0], [40.9, 373.0], [41.0, 374.0], [41.1, 374.0], [41.2, 374.0], [41.3, 375.0], [41.4, 375.0], [41.5, 376.0], [41.6, 376.0], [41.7, 377.0], [41.8, 377.0], [41.9, 378.0], [42.0, 378.0], [42.1, 378.0], [42.2, 379.0], [42.3, 379.0], [42.4, 379.0], [42.5, 380.0], [42.6, 380.0], [42.7, 381.0], [42.8, 381.0], [42.9, 381.0], [43.0, 382.0], [43.1, 382.0], [43.2, 383.0], [43.3, 383.0], [43.4, 384.0], [43.5, 384.0], [43.6, 384.0], [43.7, 384.0], [43.8, 385.0], [43.9, 386.0], [44.0, 386.0], [44.1, 386.0], [44.2, 387.0], [44.3, 387.0], [44.4, 388.0], [44.5, 388.0], [44.6, 389.0], [44.7, 389.0], [44.8, 389.0], [44.9, 390.0], [45.0, 390.0], [45.1, 391.0], [45.2, 391.0], [45.3, 391.0], [45.4, 392.0], [45.5, 392.0], [45.6, 393.0], [45.7, 393.0], [45.8, 393.0], [45.9, 394.0], [46.0, 394.0], [46.1, 394.0], [46.2, 394.0], [46.3, 395.0], [46.4, 395.0], [46.5, 395.0], [46.6, 395.0], [46.7, 396.0], [46.8, 396.0], [46.9, 397.0], [47.0, 397.0], [47.1, 397.0], [47.2, 398.0], [47.3, 398.0], [47.4, 399.0], [47.5, 399.0], [47.6, 400.0], [47.7, 400.0], [47.8, 400.0], [47.9, 401.0], [48.0, 401.0], [48.1, 401.0], [48.2, 401.0], [48.3, 402.0], [48.4, 402.0], [48.5, 402.0], [48.6, 403.0], [48.7, 403.0], [48.8, 404.0], [48.9, 404.0], [49.0, 404.0], [49.1, 405.0], [49.2, 405.0], [49.3, 405.0], [49.4, 406.0], [49.5, 407.0], [49.6, 407.0], [49.7, 407.0], [49.8, 408.0], [49.9, 408.0], [50.0, 409.0], [50.1, 409.0], [50.2, 410.0], [50.3, 410.0], [50.4, 411.0], [50.5, 411.0], [50.6, 412.0], [50.7, 413.0], [50.8, 413.0], [50.9, 414.0], [51.0, 414.0], [51.1, 414.0], [51.2, 415.0], [51.3, 415.0], [51.4, 416.0], [51.5, 416.0], [51.6, 417.0], [51.7, 417.0], [51.8, 417.0], [51.9, 418.0], [52.0, 418.0], [52.1, 419.0], [52.2, 419.0], [52.3, 419.0], [52.4, 420.0], [52.5, 420.0], [52.6, 421.0], [52.7, 421.0], [52.8, 422.0], [52.9, 422.0], [53.0, 423.0], [53.1, 423.0], [53.2, 423.0], [53.3, 424.0], [53.4, 425.0], [53.5, 425.0], [53.6, 425.0], [53.7, 426.0], [53.8, 426.0], [53.9, 427.0], [54.0, 427.0], [54.1, 428.0], [54.2, 428.0], [54.3, 429.0], [54.4, 429.0], [54.5, 430.0], [54.6, 430.0], [54.7, 431.0], [54.8, 431.0], [54.9, 432.0], [55.0, 433.0], [55.1, 433.0], [55.2, 434.0], [55.3, 435.0], [55.4, 435.0], [55.5, 436.0], [55.6, 437.0], [55.7, 438.0], [55.8, 438.0], [55.9, 439.0], [56.0, 439.0], [56.1, 439.0], [56.2, 440.0], [56.3, 441.0], [56.4, 441.0], [56.5, 442.0], [56.6, 443.0], [56.7, 444.0], [56.8, 445.0], [56.9, 445.0], [57.0, 446.0], [57.1, 446.0], [57.2, 447.0], [57.3, 447.0], [57.4, 448.0], [57.5, 449.0], [57.6, 449.0], [57.7, 450.0], [57.8, 450.0], [57.9, 451.0], [58.0, 451.0], [58.1, 452.0], [58.2, 452.0], [58.3, 453.0], [58.4, 453.0], [58.5, 454.0], [58.6, 454.0], [58.7, 455.0], [58.8, 455.0], [58.9, 456.0], [59.0, 456.0], [59.1, 457.0], [59.2, 457.0], [59.3, 458.0], [59.4, 459.0], [59.5, 459.0], [59.6, 460.0], [59.7, 461.0], [59.8, 461.0], [59.9, 462.0], [60.0, 462.0], [60.1, 463.0], [60.2, 463.0], [60.3, 464.0], [60.4, 464.0], [60.5, 465.0], [60.6, 465.0], [60.7, 466.0], [60.8, 466.0], [60.9, 466.0], [61.0, 467.0], [61.1, 468.0], [61.2, 469.0], [61.3, 470.0], [61.4, 470.0], [61.5, 471.0], [61.6, 471.0], [61.7, 472.0], [61.8, 472.0], [61.9, 473.0], [62.0, 474.0], [62.1, 474.0], [62.2, 475.0], [62.3, 476.0], [62.4, 476.0], [62.5, 477.0], [62.6, 477.0], [62.7, 478.0], [62.8, 478.0], [62.9, 479.0], [63.0, 480.0], [63.1, 480.0], [63.2, 480.0], [63.3, 481.0], [63.4, 481.0], [63.5, 482.0], [63.6, 483.0], [63.7, 483.0], [63.8, 484.0], [63.9, 485.0], [64.0, 485.0], [64.1, 486.0], [64.2, 487.0], [64.3, 487.0], [64.4, 488.0], [64.5, 489.0], [64.6, 489.0], [64.7, 490.0], [64.8, 490.0], [64.9, 490.0], [65.0, 491.0], [65.1, 491.0], [65.2, 492.0], [65.3, 493.0], [65.4, 493.0], [65.5, 493.0], [65.6, 494.0], [65.7, 494.0], [65.8, 495.0], [65.9, 495.0], [66.0, 496.0], [66.1, 496.0], [66.2, 497.0], [66.3, 497.0], [66.4, 498.0], [66.5, 499.0], [66.6, 499.0], [66.7, 500.0], [66.8, 500.0], [66.9, 500.0], [67.0, 501.0], [67.1, 502.0], [67.2, 502.0], [67.3, 503.0], [67.4, 503.0], [67.5, 504.0], [67.6, 504.0], [67.7, 505.0], [67.8, 505.0], [67.9, 506.0], [68.0, 506.0], [68.1, 507.0], [68.2, 508.0], [68.3, 508.0], [68.4, 508.0], [68.5, 509.0], [68.6, 509.0], [68.7, 510.0], [68.8, 510.0], [68.9, 510.0], [69.0, 511.0], [69.1, 511.0], [69.2, 512.0], [69.3, 512.0], [69.4, 513.0], [69.5, 513.0], [69.6, 514.0], [69.7, 514.0], [69.8, 515.0], [69.9, 516.0], [70.0, 516.0], [70.1, 517.0], [70.2, 517.0], [70.3, 518.0], [70.4, 518.0], [70.5, 519.0], [70.6, 519.0], [70.7, 520.0], [70.8, 521.0], [70.9, 522.0], [71.0, 522.0], [71.1, 523.0], [71.2, 524.0], [71.3, 524.0], [71.4, 525.0], [71.5, 525.0], [71.6, 526.0], [71.7, 527.0], [71.8, 527.0], [71.9, 528.0], [72.0, 528.0], [72.1, 529.0], [72.2, 530.0], [72.3, 530.0], [72.4, 531.0], [72.5, 532.0], [72.6, 533.0], [72.7, 533.0], [72.8, 534.0], [72.9, 534.0], [73.0, 535.0], [73.1, 536.0], [73.2, 537.0], [73.3, 538.0], [73.4, 539.0], [73.5, 539.0], [73.6, 540.0], [73.7, 541.0], [73.8, 542.0], [73.9, 542.0], [74.0, 543.0], [74.1, 543.0], [74.2, 544.0], [74.3, 545.0], [74.4, 546.0], [74.5, 547.0], [74.6, 548.0], [74.7, 548.0], [74.8, 549.0], [74.9, 550.0], [75.0, 550.0], [75.1, 551.0], [75.2, 552.0], [75.3, 552.0], [75.4, 553.0], [75.5, 554.0], [75.6, 555.0], [75.7, 556.0], [75.8, 556.0], [75.9, 557.0], [76.0, 558.0], [76.1, 559.0], [76.2, 559.0], [76.3, 560.0], [76.4, 561.0], [76.5, 561.0], [76.6, 562.0], [76.7, 563.0], [76.8, 564.0], [76.9, 564.0], [77.0, 565.0], [77.1, 566.0], [77.2, 566.0], [77.3, 567.0], [77.4, 567.0], [77.5, 568.0], [77.6, 569.0], [77.7, 569.0], [77.8, 570.0], [77.9, 571.0], [78.0, 571.0], [78.1, 572.0], [78.2, 572.0], [78.3, 573.0], [78.4, 574.0], [78.5, 574.0], [78.6, 575.0], [78.7, 576.0], [78.8, 577.0], [78.9, 577.0], [79.0, 578.0], [79.1, 578.0], [79.2, 579.0], [79.3, 580.0], [79.4, 580.0], [79.5, 580.0], [79.6, 581.0], [79.7, 582.0], [79.8, 582.0], [79.9, 583.0], [80.0, 584.0], [80.1, 584.0], [80.2, 585.0], [80.3, 585.0], [80.4, 586.0], [80.5, 586.0], [80.6, 587.0], [80.7, 587.0], [80.8, 588.0], [80.9, 588.0], [81.0, 589.0], [81.1, 589.0], [81.2, 590.0], [81.3, 591.0], [81.4, 591.0], [81.5, 592.0], [81.6, 592.0], [81.7, 593.0], [81.8, 593.0], [81.9, 594.0], [82.0, 595.0], [82.1, 595.0], [82.2, 596.0], [82.3, 597.0], [82.4, 598.0], [82.5, 598.0], [82.6, 599.0], [82.7, 600.0], [82.8, 600.0], [82.9, 601.0], [83.0, 602.0], [83.1, 603.0], [83.2, 603.0], [83.3, 604.0], [83.4, 605.0], [83.5, 606.0], [83.6, 606.0], [83.7, 607.0], [83.8, 608.0], [83.9, 608.0], [84.0, 609.0], [84.1, 610.0], [84.2, 610.0], [84.3, 611.0], [84.4, 612.0], [84.5, 613.0], [84.6, 613.0], [84.7, 614.0], [84.8, 615.0], [84.9, 615.0], [85.0, 616.0], [85.1, 617.0], [85.2, 617.0], [85.3, 618.0], [85.4, 619.0], [85.5, 619.0], [85.6, 620.0], [85.7, 621.0], [85.8, 622.0], [85.9, 623.0], [86.0, 624.0], [86.1, 624.0], [86.2, 626.0], [86.3, 627.0], [86.4, 628.0], [86.5, 629.0], [86.6, 630.0], [86.7, 631.0], [86.8, 632.0], [86.9, 633.0], [87.0, 634.0], [87.1, 634.0], [87.2, 635.0], [87.3, 636.0], [87.4, 636.0], [87.5, 637.0], [87.6, 638.0], [87.7, 638.0], [87.8, 639.0], [87.9, 640.0], [88.0, 641.0], [88.1, 641.0], [88.2, 642.0], [88.3, 643.0], [88.4, 644.0], [88.5, 644.0], [88.6, 645.0], [88.7, 646.0], [88.8, 646.0], [88.9, 647.0], [89.0, 648.0], [89.1, 650.0], [89.2, 651.0], [89.3, 652.0], [89.4, 652.0], [89.5, 654.0], [89.6, 654.0], [89.7, 655.0], [89.8, 656.0], [89.9, 657.0], [90.0, 659.0], [90.1, 660.0], [90.2, 661.0], [90.3, 662.0], [90.4, 664.0], [90.5, 665.0], [90.6, 666.0], [90.7, 667.0], [90.8, 668.0], [90.9, 669.0], [91.0, 671.0], [91.1, 672.0], [91.2, 672.0], [91.3, 673.0], [91.4, 673.0], [91.5, 675.0], [91.6, 676.0], [91.7, 676.0], [91.8, 677.0], [91.9, 678.0], [92.0, 679.0], [92.1, 680.0], [92.2, 681.0], [92.3, 681.0], [92.4, 683.0], [92.5, 684.0], [92.6, 685.0], [92.7, 686.0], [92.8, 687.0], [92.9, 688.0], [93.0, 689.0], [93.1, 689.0], [93.2, 690.0], [93.3, 691.0], [93.4, 692.0], [93.5, 693.0], [93.6, 694.0], [93.7, 695.0], [93.8, 696.0], [93.9, 697.0], [94.0, 698.0], [94.1, 699.0], [94.2, 700.0], [94.3, 701.0], [94.4, 702.0], [94.5, 703.0], [94.6, 704.0], [94.7, 706.0], [94.8, 707.0], [94.9, 708.0], [95.0, 709.0], [95.1, 710.0], [95.2, 712.0], [95.3, 713.0], [95.4, 713.0], [95.5, 715.0], [95.6, 716.0], [95.7, 717.0], [95.8, 719.0], [95.9, 720.0], [96.0, 722.0], [96.1, 724.0], [96.2, 725.0], [96.3, 726.0], [96.4, 729.0], [96.5, 730.0], [96.6, 733.0], [96.7, 736.0], [96.8, 738.0], [96.9, 740.0], [97.0, 742.0], [97.1, 744.0], [97.2, 745.0], [97.3, 747.0], [97.4, 748.0], [97.5, 751.0], [97.6, 755.0], [97.7, 757.0], [97.8, 761.0], [97.9, 764.0], [98.0, 767.0], [98.1, 771.0], [98.2, 782.0], [98.3, 794.0], [98.4, 799.0], [98.5, 803.0], [98.6, 810.0], [98.7, 813.0], [98.8, 822.0], [98.9, 1059.0], [99.0, 1085.0], [99.1, 1208.0], [99.2, 1394.0], [99.3, 1501.0], [99.4, 1729.0], [99.5, 2246.0], [99.6, 2385.0], [99.7, 2462.0], [99.8, 2862.0], [99.9, 2998.0], [100.0, 3123.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3174.0, "series": [{"data": [[0.0, 92.0], [600.0, 1478.0], [700.0, 542.0], [800.0, 52.0], [900.0, 5.0], [1000.0, 21.0], [1100.0, 8.0], [1200.0, 9.0], [1300.0, 6.0], [1400.0, 11.0], [1500.0, 9.0], [100.0, 198.0], [1600.0, 4.0], [1700.0, 3.0], [1800.0, 1.0], [1900.0, 1.0], [2000.0, 2.0], [2100.0, 4.0], [2200.0, 6.0], [2300.0, 11.0], [2400.0, 17.0], [2500.0, 5.0], [2600.0, 1.0], [2800.0, 2.0], [2700.0, 1.0], [2900.0, 12.0], [3000.0, 10.0], [3100.0, 2.0], [200.0, 2633.0], [300.0, 3174.0], [400.0, 2454.0], [500.0, 2049.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 90.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8579.0, "series": [{"data": [[0.0, 8579.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4154.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 90.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.00789313904056, "minX": 1.79684622E12, "maxY": 50.0, "series": [{"data": [[1.79684622E12, 45.00789313904056], [1.79684634E12, 49.591898225644464], [1.79684628E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684634E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 67.75757575757575, "minX": 2.0, "maxY": 816.0833333333335, "series": [{"data": [[32.0, 218.78571428571428], [33.0, 346.70000000000005], [2.0, 672.0], [34.0, 439.1111111111111], [35.0, 344.2142857142857], [36.0, 257.61290322580646], [37.0, 253.92857142857144], [38.0, 311.36363636363626], [39.0, 348.0], [40.0, 427.25], [41.0, 513.9677419354839], [42.0, 341.95833333333337], [43.0, 267.08333333333326], [44.0, 271.1], [45.0, 258.6216216216216], [46.0, 296.55555555555554], [47.0, 454.16666666666663], [48.0, 490.6333333333333], [49.0, 365.5000000000001], [50.0, 460.96230375283267], [4.0, 701.0], [5.0, 711.0], [7.0, 730.0], [8.0, 744.0], [9.0, 698.0], [10.0, 703.0], [11.0, 816.0833333333335], [12.0, 67.75757575757575], [13.0, 106.15384615384616], [14.0, 184.77777777777777], [15.0, 231.52173913043475], [16.0, 136.7741935483871], [17.0, 135.51612903225805], [18.0, 213.73333333333332], [19.0, 254.0], [20.0, 176.63636363636365], [21.0, 403.1111111111111], [22.0, 271.37500000000006], [23.0, 177.1290322580645], [24.0, 164.875], [25.0, 292.41176470588243], [26.0, 382.58333333333337], [27.0, 544.75], [28.0, 578.2727272727273], [29.0, 397.6842105263159], [30.0, 177.28947368421052], [31.0, 202.49999999999994]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.62255322467443, 448.6666926616247]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 8861.433333333332, "minX": 1.79684622E12, "maxY": 30178.35, "series": [{"data": [[1.79684622E12, 15195.5], [1.79684634E12, 13778.6], [1.79684628E12, 30178.35]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684622E12, 9772.2], [1.79684634E12, 8861.433333333332], [1.79684628E12, 19407.933333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684634E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 412.0446265938073, "minX": 1.79684622E12, "maxY": 470.207231335788, "series": [{"data": [[1.79684622E12, 412.0446265938073], [1.79684634E12, 470.207231335788], [1.79684628E12, 457.27132375420234]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684634E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 412.0088038858522, "minX": 1.79684622E12, "maxY": 470.1995313023095, "series": [{"data": [[1.79684622E12, 412.0088038858522], [1.79684634E12, 470.1995313023095], [1.79684628E12, 457.2597065117718]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684634E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684622E12, "maxY": 4.106557377049192, "series": [{"data": [[1.79684622E12, 4.106557377049192], [1.79684634E12, 0.0], [1.79684628E12, 1.9393151941302371]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684634E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 14.0, "minX": 1.79684622E12, "maxY": 3123.0, "series": [{"data": [[1.79684622E12, 1098.0], [1.79684634E12, 807.0], [1.79684628E12, 3123.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684622E12, 673.0], [1.79684634E12, 680.0], [1.79684628E12, 636.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684622E12, 752.0], [1.79684634E12, 766.0], [1.79684628E12, 2238.689999999995]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684622E12, 714.25], [1.79684634E12, 709.0], [1.79684628E12, 703.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684622E12, 14.0], [1.79684634E12, 202.0], [1.79684628E12, 219.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684622E12, 392.0], [1.79684634E12, 463.0], [1.79684628E12, 401.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684634E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 55.0, "minX": 11.0, "maxY": 2960.0, "series": [{"data": [[11.0, 2592.0], [17.0, 2339.0], [19.0, 724.0], [22.0, 1495.5], [26.0, 953.0], [29.0, 2960.0], [44.0, 55.0], [63.0, 705.0], [66.0, 798.0], [70.0, 661.5], [71.0, 695.0], [68.0, 1266.5], [75.0, 652.5], [74.0, 676.5], [72.0, 737.5], [77.0, 612.0], [78.0, 720.0], [76.0, 660.5], [81.0, 592.0], [83.0, 567.0], [80.0, 582.0], [84.0, 203.5], [85.0, 597.0], [87.0, 576.0], [90.0, 603.0], [89.0, 580.0], [88.0, 596.0], [91.0, 573.0], [94.0, 556.5], [93.0, 594.0], [99.0, 508.0], [97.0, 494.0], [96.0, 467.5], [102.0, 472.5], [101.0, 464.0], [104.0, 502.0], [105.0, 496.0], [107.0, 278.0], [111.0, 423.0], [110.0, 336.5], [108.0, 509.0], [109.0, 331.0], [114.0, 304.5], [116.0, 313.5], [117.0, 361.0], [119.0, 379.0], [123.0, 481.0], [120.0, 407.0], [121.0, 402.0], [125.0, 301.0], [126.0, 320.5], [124.0, 419.0], [127.0, 350.0], [132.0, 414.0], [129.0, 427.0], [130.0, 399.0], [128.0, 404.5], [133.0, 456.0], [134.0, 346.5], [131.0, 367.0], [143.0, 272.0], [140.0, 395.0], [136.0, 340.0], [137.0, 356.0], [141.0, 390.0], [138.0, 322.0], [151.0, 333.0], [144.0, 360.5], [148.0, 316.0], [150.0, 304.0], [149.0, 313.0], [154.0, 346.5], [153.0, 314.0], [159.0, 326.0], [164.0, 299.0], [160.0, 300.0], [170.0, 312.0], [171.0, 254.0], [176.0, 317.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 176.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 55.0, "minX": 11.0, "maxY": 2960.0, "series": [{"data": [[11.0, 2592.0], [17.0, 2339.0], [19.0, 724.0], [22.0, 1495.5], [26.0, 953.0], [29.0, 2960.0], [44.0, 55.0], [63.0, 705.0], [66.0, 798.0], [70.0, 661.5], [71.0, 695.0], [68.0, 1266.5], [75.0, 652.5], [74.0, 676.5], [72.0, 737.5], [77.0, 612.0], [78.0, 720.0], [76.0, 660.5], [81.0, 592.0], [83.0, 567.0], [80.0, 582.0], [84.0, 203.5], [85.0, 597.0], [87.0, 576.0], [90.0, 603.0], [89.0, 580.0], [88.0, 596.0], [91.0, 573.0], [94.0, 556.5], [93.0, 594.0], [99.0, 508.0], [97.0, 494.0], [96.0, 467.5], [102.0, 472.5], [101.0, 464.0], [104.0, 502.0], [105.0, 496.0], [107.0, 278.0], [111.0, 423.0], [110.0, 336.5], [108.0, 509.0], [109.0, 331.0], [114.0, 304.5], [116.0, 313.5], [117.0, 361.0], [119.0, 379.0], [123.0, 481.0], [120.0, 407.0], [121.0, 402.0], [125.0, 301.0], [126.0, 320.5], [124.0, 419.0], [127.0, 350.0], [132.0, 414.0], [129.0, 427.0], [130.0, 399.0], [128.0, 404.5], [133.0, 456.0], [134.0, 346.5], [131.0, 367.0], [143.0, 272.0], [140.0, 395.0], [136.0, 340.0], [137.0, 356.0], [141.0, 390.0], [138.0, 322.0], [151.0, 333.0], [144.0, 360.5], [148.0, 316.0], [150.0, 304.0], [149.0, 313.0], [154.0, 346.5], [153.0, 314.0], [159.0, 326.0], [164.0, 299.0], [160.0, 299.5], [170.0, 312.0], [171.0, 254.0], [176.0, 317.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 176.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 48.95, "minX": 1.79684622E12, "maxY": 109.03333333333333, "series": [{"data": [[1.79684622E12, 55.733333333333334], [1.79684634E12, 48.95], [1.79684628E12, 109.03333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684634E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 49.78333333333333, "minX": 1.79684622E12, "maxY": 109.03333333333333, "series": [{"data": [[1.79684622E12, 54.9], [1.79684634E12, 49.78333333333333], [1.79684628E12, 109.03333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684634E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 49.78333333333333, "minX": 1.79684622E12, "maxY": 109.03333333333333, "series": [{"data": [[1.79684622E12, 54.9], [1.79684634E12, 49.78333333333333], [1.79684628E12, 109.03333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684634E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 49.78333333333333, "minX": 1.79684622E12, "maxY": 109.03333333333333, "series": [{"data": [[1.79684622E12, 54.9], [1.79684634E12, 49.78333333333333], [1.79684628E12, 109.03333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684634E12, "title": "Total Transactions Per Second"}},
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

